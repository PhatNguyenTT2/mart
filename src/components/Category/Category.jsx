import { CategorySection } from './sections/CategorySection';
import { TagSection } from './sections/TagSection';

export default function Category() {
  return (
    <div className="flex flex-col gap-8">
      <CategorySection />
      <TagSection />
    </div>
  );
}
