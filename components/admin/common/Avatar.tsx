import { Avatar as PaperAvatar } from "react-native-paper";

interface Props {
  name: string;
  size?: number;
}

export default function Avatar({ name, size = 46 }: Props) {
  return <PaperAvatar.Text size={size} label={name.charAt(0).toUpperCase()} />;
}
