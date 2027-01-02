import Workdata from '@/assets/work.json';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Mi from '@/public/image4.jpg';
import Footer from '@/components/footer';

import { motion } from 'motion/react'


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
    <div className="w-full min-h-screen flex justify-center bg-[#1c1e20]">
      <div className="w-full h-full lg:w-320 flex flex-col items-center pt-30 pb-30">

        {/* Project Cover */}
        <div className="w-230 h-130 rounded-3xl bg-[#ffffff]/5 ring-1 ring-[#ffffff]/20 overflow-hidden">
          <video src='/video/lumen.mp4' autoPlay loop playsInline muted preload='auto'></video>
        </div>

        {/* Project Information */}
        <div className="lg:w-230 flex flex-col mt-10 gap-4 pb-20 border-b border-[#ffffff]/20">

          {/* Project Name */}
          <h1 className="text-4xl font-bold text-white">
            {project.name}
          </h1>

          {/* Project Description */}
          <p className="text-white/60 text-base leading-7">
            {project.description}
          </p>

          <label className='text-[#ffffff] font-[Inter] text-[20px] mt-10'>Details</label>
          <p className='text-white/60 text-base leading-7'>{project.details}</p>
        </div>

        <div className='w-full lg:w-230 flex justiy-center items-center font-[Inter] mt-15 pl-3 pr-3'>
          <li className='w-[20%] flex flex-col list-none text-[#ffffff]/60 gap-1'>
            <span className='font-light text-[13px]'>Role</span>
            <span className='font-medium text-[15px]'>{project.role}</span>
          </li>
          <li className='w-[57%] list-none flex flex-col items-center text-[#ffffff]/60 gap-1'>
            <span className='font-light text-[13px]'>Team</span>
            <div style={{ backgroundImage: `url(${Mi.src})` }} className='w-7 h-7 bg-cover bg-center rounded-[50px]'></div>
          </li>
          <li className='w-[23%] flex flex-col list-none text-[#ffffff]/60 gap-1 items-start'>
            <span className='font-light text-[13px]'>Timeline</span>
            <span className='font-medium text-[15px]'>{project.timeline}</span>
          </li>
        </div>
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