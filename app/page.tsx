import { HomeContainer } from '@/containers/Home/HomeContainer';

export default function Home() {
  return (
    <>
      <div className="flex flex-wrap justify-between items-end gap-4 pb-2 border-b border-gray-200 dark:border-gray-800">
        <div className="flex flex-col gap-1">
          <h1 className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Dashboard</h1>
          <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal">Tổng quan hệ thống CRM</p>
        </div>
      </div>
      <HomeContainer />
    </>
  );
}
