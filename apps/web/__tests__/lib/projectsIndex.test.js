import {
	DEFAULT_SETTINGS,
	applyFilters,
	buildCategories,
	decorateProjects,
	padNumber,
	sortProjectsForIndex,
	summarizeSettings,
} from '../../lib/projectsIndex';

// 제목순과 카테고리순의 기대 결과가 로케일에 따라 달라지지 않도록 구성한다.
const raw = [
	{ id: 1, title: 'Delta', category: 'Backend', headerPublishDate: '2025.03 – 2025.06' },
	{ id: 2, title: 'alpha', category: 'Realtime', headerPublishDate: '2026.01 – 진행 중' },
	{ id: 3, title: 'Charlie', category: 'Backend', headerPublishDate: 'TBD' },
	{ id: 4, title: 'Bravo', category: 'Low-level', headerPublishDate: '2025.10' },
	{ id: 5, title: 'Echo', category: 'Realtime', headerPublishDate: '2024.01 – 2024.05' },
];

const ids = (list) => list.map((p) => p.id);
const defaults = { category: 'all', search: '', sort: 'newest' };

describe('sortProjectsForIndex', () => {
	it('시작 연월 내림차순, 연도가 없으면 마지막', () => {
		expect(ids(sortProjectsForIndex(raw))).toEqual([2, 4, 1, 5, 3]);
	});

	it('원본 배열을 바꾸지 않고 API 필드를 그대로 유지', () => {
		const copy = raw.map((p) => ({ ...p }));
		const sorted = sortProjectsForIndex(raw);
		expect(raw).toEqual(copy);
		expect(sorted[0]).toBe(raw[1]);
		expect(sorted[0]).not.toHaveProperty('year');
	});

	it('정렬 방향과 관계없이 월이나 연도가 없는 날짜는 같은 범위의 유효한 날짜 뒤에 둔다', () => {
		const projects = [
			[1, 'Alpha', '2025.03 – 진행 중'],
			[2, 'Zulu', '2025.10'],
			[3, 'Beta', '2025.10.20'],
			[4, 'Year only', '2025'],
			[5, 'Unknown', ''],
			[6, 'Older', '2024.12'],
			[7, 'Invalid month', '2025.13'],
			[8, 'April', '2025-04'],
		].map(([id, title, headerPublishDate]) => ({ id, title, headerPublishDate }));
		const newest = sortProjectsForIndex(projects);

		expect(ids(newest)).toEqual([3, 2, 8, 1, 7, 4, 6, 5]);
		expect(ids(applyFilters(decorateProjects(newest), { ...defaults, sort: 'oldest' }))).toEqual([
			6, 1, 8, 3, 2, 7, 4, 5,
		]);
	});
});

describe('decorateProjects', () => {
	it('props 순서대로 1부터 번호를 붙이고 parseYear 로 연도를 계산', () => {
		const decorated = decorateProjects(sortProjectsForIndex(raw));
		expect(decorated.map((p) => [p.id, p.number, p.year])).toEqual([
			[2, 1, '2026'],
			[4, 2, '2025'],
			[1, 3, '2025'],
			[5, 4, '2024'],
			[3, 5, ''],
		]);
	});
});

describe('applyFilters', () => {
	const decorated = decorateProjects(sortProjectsForIndex(raw));

	it('기본값은 서버가 정한 최신순 번호 순서를 그대로 사용', () => {
		expect(ids(applyFilters(decorated, defaults))).toEqual([2, 4, 1, 5, 3]);
	});

	it('오래된순은 시작 연월을 따르고 이름순과 카테고리순은 기존 규칙을 따름', () => {
		expect(ids(applyFilters(decorated, { ...defaults, sort: 'oldest' }))).toEqual([5, 1, 4, 2, 3]);
		expect(ids(applyFilters(decorated, { ...defaults, sort: 'az' }))).toEqual([2, 4, 3, 1, 5]);
		expect(ids(applyFilters(decorated, { ...defaults, sort: 'cat' }))).toEqual([3, 1, 4, 2, 5]);
	});

	it('카테고리는 정확히 일치하는 항목만 남김', () => {
		expect(ids(applyFilters(decorated, { ...defaults, category: 'Backend' }))).toEqual([1, 3]);
	});

	it('검색은 제목/카테고리만 대소문자 없이 부분 일치 (앞뒤 공백 무시)', () => {
		expect(ids(applyFilters(decorated, { ...defaults, search: '  ALPHA ' }))).toEqual([2]);
		expect(ids(applyFilters(decorated, { ...defaults, search: 'real' }))).toEqual([2, 5]);
		// 연도/기간/ID 는 검색 대상이 아니다
		expect(applyFilters(decorated, { ...defaults, search: '2025' })).toEqual([]);
		expect(applyFilters(decorated, { ...defaults, search: 'TBD' })).toEqual([]);
	});

	it('검색 + 카테고리 + 정렬을 함께 적용해도 번호는 유지', () => {
		const result = applyFilters(decorated, { category: 'Realtime', search: 'o', sort: 'az' });
		expect(result.map((p) => [p.id, p.number])).toEqual([[5, 4]]);
	});

	it('입력 배열을 바꾸지 않음', () => {
		const before = ids(decorated);
		applyFilters(decorated, { ...defaults, sort: 'az' });
		expect(ids(decorated)).toEqual(before);
	});
});

describe('buildCategories', () => {
	it('중복을 제거한 카테고리 이름 목록 (이름순, 개수 없음)', () => {
		expect(buildCategories(decorateProjects(raw))).toEqual(['Backend', 'Low-level', 'Realtime']);
	});
});

describe('summarizeSettings', () => {
	it('기본값이면 빈 문자열', () => {
		expect(summarizeSettings(DEFAULT_SETTINGS)).toBe('');
	});

	it('기본값이 아닌 설정만 카테고리 · 정렬 · 보기 순서로 요약', () => {
		expect(summarizeSettings({ category: 'Backend', sort: 'newest', view: 'grid' })).toBe('Backend');
		expect(summarizeSettings({ category: 'all', sort: 'az', view: 'list' })).toBe('이름순 · 목록 보기');
		expect(summarizeSettings({ category: 'Realtime', sort: 'cat', view: 'list' })).toBe(
			'Realtime · 카테고리순 · 목록 보기',
		);
		expect(summarizeSettings({ category: 'all', sort: 'oldest', view: 'grid' })).toBe('오래된순');
	});
});

it('padNumber 는 두 자리로 맞춤', () => {
	expect(padNumber(3)).toBe('03');
	expect(padNumber(12)).toBe('12');
});
