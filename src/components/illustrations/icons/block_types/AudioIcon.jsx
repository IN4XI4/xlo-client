import { HiOutlineSpeakerWave } from 'react-icons/hi2';

export function AudioIcon({ className }) {
  return (
    <div className={`${className} rounded-full bg-[#0098FF] flex items-center justify-center`}>
      <HiOutlineSpeakerWave className="w-3/5 h-3/5 text-white" />
    </div>
  );
}
