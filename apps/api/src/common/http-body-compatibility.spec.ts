import { Body, Controller, Get, Module, Post, Query } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { request as httpRequest } from 'node:http';
import { AddressInfo } from 'node:net';
import { gzipSync } from 'node:zlib';
import request from 'supertest';

@Controller('compatibility')
class BodyCompatibilityController {
  @Post()
  echo(@Body() body: Record<string, unknown>): Record<string, unknown> {
    return body;
  }

  @Get()
  query(@Query() query: Record<string, unknown>): Record<string, unknown> {
    return query;
  }
}

@Module({ controllers: [BodyCompatibilityController] })
class BodyCompatibilityModule {}

describe('HTTP parser security and compatibility', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    app = await NestFactory.create<NestExpressApplication>(BodyCompatibilityModule, {
      logger: false,
    });
    await app.listen(0, '127.0.0.1');
  });

  afterAll(async () => {
    await app.close();
  });

  function postCompressed(body: Buffer): Promise<{
    status: number;
    body: Record<string, unknown>;
  }> {
    const { port } = app.getHttpServer().address() as AddressInfo;
    return new Promise((resolve, reject) => {
      // Send raw bytes: JSON-oriented clients may serialize Buffer into an object.
      const req = httpRequest({
        host: '127.0.0.1',
        port,
        path: '/compatibility',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Encoding': 'gzip',
          'Content-Length': body.length,
        },
      }, (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('error', reject);
        res.on('end', () => {
          try {
            resolve({
              status: res.statusCode ?? 0,
              body: JSON.parse(Buffer.concat(chunks).toString()),
            });
          } catch (error) {
            reject(error);
          }
        });
      });
      req.on('error', reject);
      req.end(body);
    });
  }

  it('preserves JSON bodies and nested form submissions', async () => {
    await request(app.getHttpServer())
      .post('/compatibility')
      .send({ password: 'compatibility-only', nested: { title: '소개' } })
      .expect(201, { password: 'compatibility-only', nested: { title: '소개' } });

    await request(app.getHttpServer())
      .post('/compatibility')
      .type('form')
      .send('profile[title]=developer&tags[]=one&tags[]=two')
      .expect(201, { profile: { title: 'developer' }, tags: ['one', 'two'] });
  });

  it('preserves nested and repeated query parameters', async () => {
    await request(app.getHttpServer())
      .get('/compatibility?filter[category]=web&tags=one&tags=two')
      .expect(200, { filter: { category: 'web' }, tags: ['one', 'two'] });
  });

  it('accepts valid compressed JSON without changing its content', async () => {
    const response = await postCompressed(
      gzipSync(JSON.stringify({ title: 'compressed request' })),
    );
    expect(response).toEqual({ status: 201, body: { title: 'compressed request' } });
  });

  it('survives trailing bytes after compressed JSON (GHSA-27r3-jxmh-p828)', async () => {
    const body = Buffer.concat([
      gzipSync(JSON.stringify({ title: 'compressed request' })),
      Buffer.from('invalid trailing compressed data'),
    ]);
    const response = await postCompressed(body);
    expect([201, 400]).toContain(response.status);
    await new Promise((resolve) => setTimeout(resolve, 20));
    await request(app.getHttpServer()).get('/compatibility').expect(200, {});
  });

  it('rejects invalid and oversized JSON while continuing to serve requests', async () => {
    await request(app.getHttpServer())
      .post('/compatibility')
      .set('Content-Type', 'application/json')
      .send('{broken')
      .expect(400);
    await request(app.getHttpServer())
      .post('/compatibility')
      .send({ text: 'x'.repeat(110 * 1024) })
      .expect(413);
    await request(app.getHttpServer()).get('/compatibility').expect(200, {});
  });
});
