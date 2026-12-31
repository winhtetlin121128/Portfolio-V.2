import Workdata from '@/assets/work.json';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

// Generate static routes
export function generateStaticParams() {
  return Workdata.map((data) => ({
    id: data.name.toLowerCase().replace(/\s+/g, '-'),
  }));
}

// Parent page
export default function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

// Project content
async function ProjectContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = Workdata.find(
    (data) =>
      data.name.toLowerCase().replace(/\s+/g, '-') === id
  );

  if (!project) notFound();

  return (
    <div className="w-full min-h-screen">
      <div className='w-full h-full lg:w-320'>
        
      </div>
    </div>
  );
}

// Loading fallback
function ProjectLoading() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <p className="text-white/50 animate-pulse">
        Loading project...
      </p>
    </div>
  );
}