import { DealTitleSection } from './sections/DealTitleSection';
import { DealProductSection } from './sections/DealProductSection';

export default function Deal() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-8 py-8">
      <DealTitleSection />
      <DealProductSection />
    </div>
  );
}
