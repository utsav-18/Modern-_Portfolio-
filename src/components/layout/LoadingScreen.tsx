import Monogram from '@/components/ui/Monogram';

export default function LoadingScreen() {
  return (
    <div className="boot-signal" aria-hidden="true">
      <Monogram />
      <span>Utsav Raj</span>
      <div className="boot-track"><i /></div>
    </div>
  );
}
