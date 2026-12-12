import { ProjectileSimulation } from "@/components/projects/projectile-simulation/simulation";
import TowerOfHanoi from "@/components/projects/tower-of-hanoi/simulation";

const customContent = {
  "tower-of-hanoi-simulation": () => <TowerOfHanoi />,
  "projectile-simulation": () => <ProjectileSimulation />,
};

type CustomContentProps = {
  id: string;
};

export default function CustomContent({ id }: CustomContentProps) {
  const Component = customContent[id as keyof typeof customContent];

  if (!Component) {
    return null;
  }

  return <Component />;
}
