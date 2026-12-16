import Head from 'next/head';

function PagesMetaHead({
	title = '이석호 · 백엔드 개발자 포트폴리오',
	keywords,
	description = '백엔드 개발자 이석호의 프로젝트와 개발 경험을 소개합니다.',
}) {
	return (
		<Head>
			<meta
				name="viewport"
				content="width=device-width, initial-scale=1"
			/>
			{keywords ? <meta name="keywords" content={keywords} /> : null}
			<meta name="description" content={description} />
			<meta charSet="utf-8" />
			<link rel="icon" href="/favicon.ico" />
			<title>{title}</title>
		</Head>
	);
}

export default PagesMetaHead;
