import { Container } from "@mantine/core";
import type { ReactNode } from "react";

interface LandingContainerProps {
  children: ReactNode;
}

export function LandingContainer({ children }: LandingContainerProps) {
  return (
    <Container size="xl" px="md">
      {children}
    </Container>
  );
}
