declare module 'react-day-picker' {
  import { ComponentProps } from 'react';
  
  export interface DayPickerProps extends ComponentProps<'div'> {
    mode?: 'single' | 'multiple' | 'range';
    selected?: Date | Date[] | { from: Date; to: Date };
    onSelect?: (date: Date | undefined) => void;
    disabled?: Date[] | ((date: Date) => boolean);
    className?: string;
    classNames?: Record<string, string>;
    style?: React.CSSProperties;
    components?: {
      IconLeft?: React.ComponentType<any>;
      IconRight?: React.ComponentType<any>;
    };
    [key: string]: any;
  }

  export const DayPicker: React.FC<DayPickerProps>;
}