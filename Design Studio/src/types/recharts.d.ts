declare module 'recharts' {
  import { ComponentType, HTMLAttributes, SVGAttributes } from 'react';

  interface TooltipProps<TValue = any, TName = string> {
    active?: boolean;
    payload?: Array<{
      value: TValue;
      name: TName;
      color: string;
      dataKey?: string | number;
      fill?: string;
      stroke?: string;
      strokeWidth?: number;
      [key: string]: any;
    }>;
    label?: string;
    [key: string]: any;
  }

  interface LegendProps {
    payload?: Array<{
      value: any;
      type?: string;
      id?: string;
      color?: string;
      [key: string]: any;
    }>;
    verticalAlign?: 'top' | 'middle' | 'bottom';
    [key: string]: any;
  }

  export interface ChartProps extends HTMLAttributes<HTMLDivElement> {
    width?: number;
    height?: number;
    data?: any[];
    margin?: { top: number; right: number; bottom: number; left: number };
    [key: string]: any;
  }

  export const LineChart: ComponentType<ChartProps>;
  export const BarChart: ComponentType<ChartProps>;
  export const PieChart: ComponentType<ChartProps>;
  export const AreaChart: ComponentType<ChartProps>;
  export const Line: ComponentType<any>;
  export const Bar: ComponentType<any>;
  export const Pie: ComponentType<any>;
  export const Area: ComponentType<any>;
  export const XAxis: ComponentType<any>;
  export const YAxis: ComponentType<any>;
  export const CartesianGrid: ComponentType<any>;
  export const Tooltip: ComponentType<TooltipProps>;
  export const Legend: ComponentType<LegendProps>;
  export const ResponsiveContainer: ComponentType<any>;
}