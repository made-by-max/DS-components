import React from 'react';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from './NavigationMenu';

const meta = {
  title: 'Components/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ padding: '24px' }}><Story /></div>],
};

export default meta;

export const Basic = {
  name: 'Basic',
  render: () => (
    <NavigationMenu>
      <NavigationMenuItem>
        <NavigationMenuLink href="#">Home</NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Components</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', minWidth: 320 }}>
            <NavigationMenuLink href="#">Button</NavigationMenuLink>
            <NavigationMenuLink href="#">Badge</NavigationMenuLink>
            <NavigationMenuLink href="#">Card</NavigationMenuLink>
            <NavigationMenuLink href="#">Dialog</NavigationMenuLink>
            <NavigationMenuLink href="#">Input</NavigationMenuLink>
            <NavigationMenuLink href="#">Select</NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>Tokens</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 200 }}>
            <NavigationMenuLink href="#">Colors</NavigationMenuLink>
            <NavigationMenuLink href="#">Typography</NavigationMenuLink>
            <NavigationMenuLink href="#">Spacing</NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="#">About</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenu>
  ),
};
