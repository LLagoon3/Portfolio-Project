import Link from 'next/link';
import PagesMetaHead from '../components/PagesMetaHead';
import ProjectsLayout from '../components/projects/minimal/ProjectsLayout';
import styles from '../components/projects/minimal/Projects.module.css';

export default function NotFoundPage() {
	return (
		<>
			<PagesMetaHead
				title="페이지를 찾을 수 없습니다 · 이석호"
				description="주소를 확인하거나 포트폴리오 홈과 프로젝트 목록으로 이동하세요."
			/>
			<section className={styles.notFound} aria-labelledby="not-found-title">
				<h1 id="not-found-title" className={styles.title}>
					페이지를 찾을 수 없습니다
				</h1>
				<p>주소가 바뀌었거나 페이지가 삭제되었을 수 있습니다.</p>
				<div className={styles.toolbar}>
					<Link href="/" className={`${styles.btn} ${styles.btnPrimary}`}>
						홈으로
					</Link>
					<Link href="/projects" className={styles.btn}>
						프로젝트 목록
					</Link>
				</div>
			</section>
		</>
	);
}

NotFoundPage.getLayout = (page) => (
	<ProjectsLayout currentHref={null} showFooterCta={false}>
		{page}
	</ProjectsLayout>
);
NotFoundPage.minimalShell = true;
