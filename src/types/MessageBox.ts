export interface MessageBoxProps {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
}

export interface MessageBoxPropsFadeToBlack {
  setFadeToBlack: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface MessageBoxPropsPause {
  setDialogueStage: React.Dispatch<React.SetStateAction<number>>;
  handlePause: () => void;
}
