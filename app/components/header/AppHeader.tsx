"use client";

import {
  Header,
  HeaderLeft,
  HeaderRight,
  HeaderTitle,
  ThemeToggle,
  Button
} from "@vnuiraguru/dashboard-ui";

import { Menu } from "lucide-react";
interface AppHeaderProps {
  onMobileMenuClick: () => void;
}

export default function AppHeader({
  onMobileMenuClick,
}: AppHeaderProps) {
  return (
    <Header>
      <HeaderLeft>
        <Button
          variant="link"
          size="sm"
          className="md:hidden"
          onClick={onMobileMenuClick}
          iconLeft={<Menu size={22} />}
        />

        <HeaderTitle>
          Dashboard
        </HeaderTitle>
      </HeaderLeft>

      <HeaderRight>
        <ThemeToggle />
      </HeaderRight>
    </Header>
  );
}