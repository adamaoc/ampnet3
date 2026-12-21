import AddOns from './_components/AddOns';
import EngagementModels from './_components/EngagementModels';
import ExampleScenarios from './_components/ExampleScenarios';
import FlexHubFeatures from './_components/FlexHubFeatures';
import GetStarted from './_components/GetStarted';
import PricingHeader from './_components/PricingHeader';
import ProjectTypes from './_components/ProjectTypes';

export default function PricingPage() {
  return (
    <div className="px-6 pb-20 pt-28">
      <div className="mx-auto max-w-5xl">
        <PricingHeader />
        <ProjectTypes />
        <AddOns />
        <ExampleScenarios />
        <EngagementModels />
        <FlexHubFeatures />
        <GetStarted />
      </div>
    </div>
  );
}
