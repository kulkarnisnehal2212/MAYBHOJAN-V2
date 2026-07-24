import { ReactNode } from "react";

export interface EmptyStateProps {
  title: string;
  description?: string;

  icon?: ReactNode;

  buttonText?: string;

  onPress?: () => void;
}
