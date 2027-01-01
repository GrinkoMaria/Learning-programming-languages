'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import LessonPlayer from '@/components/LessonPlayer';

export default function LessonPage() {
  const params = useParams();
  const lang = params.lang as string;
  const id = params.id as string;

  return (
    <div style={{ padding: 20, color: 'var(--text)', maxWidth: 800, margin: '0 auto' }}>
      <Link href={`/${lang}?tab=practice`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
        ← Назад к урокам
      </Link>

      <div style={{ marginTop: 20 }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].includes(id) ? (
          <LessonPlayer lessonId={id} />
        ) : (
          <p>Этот урок ещё в разработке.</p>
        )}
      </div>
    </div>
  );
}