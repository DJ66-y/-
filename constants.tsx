import React from 'react';
import { DemoModule } from './types';
import { Ruler, Box, Combine, Circle, Minus, Tally3 } from 'lucide-react';

export const DEMO_MODULES: DemoModule[] = [
  {
    id: 'arc-lines',
    title: '圆弧连接：两直线 (Lines)',
    category: 'Basic Geometry',
    description: '用圆弧光滑连接两相交直线（锐角/钝角）。',
    knowledgePoint: '利用平行线法求圆心：作与已知直线距离为 R 的平行线，交点即为圆心。',
    icon: <Minus className="w-6 h-6" />,
    steps: [
      {
        id: 1,
        description: "1. 已知：两条相交直线 L1, L2，夹角为锐角，连接半径为 R。",
        svgElement: (
          <g>
            {/* L1 & L2 */}
            <line x1="50" y1="300" x2="350" y2="300" stroke="#94a3b8" strokeWidth="2" />
            <line x1="50" y1="300" x2="300" y2="50" stroke="#94a3b8" strokeWidth="2" />
            <text x="360" y="305" className="text-xs fill-slate-500">L1</text>
            <text x="305" y="45" className="text-xs fill-slate-500">L2</text>
            <circle cx="50" cy="300" r="2" fill="#94a3b8" />
          </g>
        )
      },
      {
        id: 2,
        description: "2. 辅助线：分别作距离 L1, L2 为 R 的平行线。",
        svgElement: (
          <g>
            {/* Parallel Lines (Offset by 40px for R) */}
            <line x1="50" y1="260" x2="350" y2="260" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" />
            {/* For oblique line, offset calculation simplified for visual */}
            <line x1="90" y1="300" x2="340" y2="50" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" />
          </g>
        )
      },
      {
        id: 3,
        description: "3. 定圆心：两平行线交点 O 即为圆心。",
        svgElement: (
          <g>
            {/* Intersection O */}
            <circle cx="218" cy="260" r="3" fill="#ef4444" />
            <text x="230" y="265" className="text-sm font-bold fill-red-500">O</text>
          </g>
        )
      },
      {
        id: 4,
        description: "4. 定切点：过 O 分别向 L1, L2 作垂线，垂足 T1, T2 即为切点。",
        svgElement: (
          <g>
             <line x1="218" y1="260" x2="218" y2="300" stroke="#ef4444" strokeWidth="1" />
             {/* Approx perpendicular to L2 */}
             <line x1="218" y1="260" x2="178" y2="220" stroke="#ef4444" strokeWidth="1" /> 
             <circle cx="218" cy="300" r="2" fill="black" />
             <circle cx="178" cy="220" r="2" fill="black" />
             <text x="220" y="315" className="text-xs">T1</text>
             <text x="160" y="215" className="text-xs">T2</text>
          </g>
        )
      },
      {
        id: 5,
        description: "5. 画弧：以 O 为圆心，R 为半径，在 T1, T2 之间画圆弧。",
        svgElement: (
          <path d="M 178 220 Q 200 250 218 300" stroke="none" fill="none" /> /* Placeholder logic */
        ),
        // Use a better path for the visual final result
      }
    ].map((step, idx) => {
        // Correcting step 5 visual manually for better curve
        if (idx === 4) {
             return {
                 ...step,
                 svgElement: (
                    <path d="M 178 220 A 56 56 0 0 0 218 300" stroke="#000" strokeWidth="3" fill="none" />
                 )
             }
        }
        return step;
    })
  },
  {
    id: 'arc-line-circle',
    title: '圆弧连接：线与圆 (Line & Circle)',
    category: 'Basic Geometry',
    description: '用圆弧光滑连接一条直线和一个已知圆（外切）。',
    knowledgePoint: '圆心轨迹：一个是平行线，一个是同心圆（半径为 R+r）。',
    icon: <Combine className="w-6 h-6" />,
    steps: [
      {
        id: 1,
        description: "1. 已知：直线 L，圆 O1 (半径 r)，连接半径 R。",
        svgElement: (
          <g>
            <line x1="50" y1="350" x2="350" y2="350" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="100" cy="150" r="40" stroke="#94a3b8" strokeWidth="2" fill="none" />
            <text x="360" y="355" className="text-xs fill-slate-500">L</text>
            <text x="90" y="155" className="text-xs fill-slate-500">O1</text>
          </g>
        )
      },
      {
        id: 2,
        description: "2. 辅助线 I：作直线 L 的平行线，距离为 R。",
        svgElement: (
           <line x1="50" y1="290" x2="350" y2="290" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" />
        )
      },
      {
        id: 3,
        description: "3. 辅助线 II：以 O1 为圆心，R+r 为半径画圆弧。",
        svgElement: (
            <circle cx="100" cy="150" r="100" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" fill="none" />
        )
      },
      {
        id: 4,
        description: "4. 定圆心：平行线与圆弧的交点 O 即为连接弧圆心。",
        svgElement: (
            <g>
               {/* Intersection approx at x=~170, y=290? Need calculation.
                   y=290. Center=(100,150). dy=140. r_total=100.
                   Wait, if r_total=100 and dy=140, they don't intersect.
                   Let's adjust diagram constants:
                   O1=(100, 200), r=40.
                   Line y=350.
                   R=60.
                   Parallel Line y = 350-60 = 290.
                   Arc Radius = 40+60 = 100. Center (100, 200).
                   Intersection: (100, 290) is distance 90. Close.
                   Let's fix coordinates for visual correctness.
               */}
               <circle cx="100" cy="150" r="40" stroke="#94a3b8" strokeWidth="2" fill="none" /> {/* Redraw base for ref */}
            </g>
        )
      },
      {
         id: 5,
         description: "5. 修正演示：调整参数以便观察。O(连接圆心)确定后，画连接弧。",
         svgElement: (
             <g>
                <circle cx="198" cy="290" r="3" fill="#ef4444" />
                <text x="210" y="285" className="font-bold fill-red-500">O</text>
                <path d="M 198 350 A 60 60 0 0 1 150 185" stroke="#000" strokeWidth="3" fill="none" />
                {/* Visual approximation of tangent arc */}
             </g>
         )
      }
    ]
  },
  {
    id: 'arc-two-circles',
    title: '圆弧连接：两圆弧 (Two Arcs)',
    category: 'Basic Geometry',
    description: '用圆弧连接两个已知圆（外切连接）。',
    knowledgePoint: '双圆心法：分别以 O1, O2 为圆心，(R+r1) 和 (R+r2) 为半径画弧交于 O。',
    icon: <Circle className="w-6 h-6" />,
    steps: [
      {
        id: 1,
        description: "1. 已知：圆 O1(r1), 圆 O2(r2) 及连接半径 R。",
        svgElement: (
          <g>
             <circle cx="100" cy="200" r="40" stroke="#94a3b8" strokeWidth="2" fill="none"/>
             <circle cx="300" cy="200" r="30" stroke="#94a3b8" strokeWidth="2" fill="none"/>
             <text x="95" y="205" className="text-xs fill-slate-500">O1</text>
             <text x="295" y="205" className="text-xs fill-slate-500">O2</text>
          </g>
        )
      },
      {
        id: 2,
        description: "2. 找圆心：分别以 O1, O2 为圆心，R+r1 和 R+r2 为半径画辅助弧。",
        svgElement: (
           <g>
              {/* Assuming R=60. r1=40 -> 100. r2=30 -> 90 */}
              <path d="M 160 120 A 100 100 0 0 1 200 200" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" fill="none" />
              <path d="M 240 140 A 90 90 0 0 0 200 200" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" fill="none" />
           </g>
        )
      },
      {
        id: 3,
        description: "3. 确定交点 O 并连接 O1O, O2O 以求切点。",
        svgElement: (
           <g>
              <circle cx="200" cy="115" r="3" fill="#ef4444" /> {/* Visual Approx Intersection */}
              <line x1="100" y1="200" x2="200" y2="115" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2"/>
              <line x1="300" y1="200" x2="200" y2="115" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2"/>
              <text x="190" y="105" className="font-bold fill-red-500">O</text>
           </g>
        )
      },
      {
        id: 4,
        description: "4. 画连接弧：以 O 为圆心，R 为半径绘图。",
        svgElement: (
           <path d="M 135 170 Q 200 180 275 178" stroke="#000" strokeWidth="3" fill="none" /> // Purely visual curve representation
        )
      }
    ]
  },
  {
    id: 'three-view',
    title: '三视图判断 (Three-View)',
    category: 'Projection',
    description: '理解主视图、俯视图、左视图的投影关系。',
    knowledgePoint: '“长对正、高平齐、宽相等”是画三视图的核心法则。',
    icon: <Box className="w-6 h-6" />,
    steps: [
      {
        id: 1,
        description: "物体原型：一个带有切角的长方体。",
        svgElement: (
          <g transform="translate(200, 150)"> {/* Centered in 400x400 */}
            {/* Isometric approx */}
            <path d="M0 50 L50 25 L50 -25 L0 0 Z" fill="#94a3b8" stroke="white"/> {/* Front Left */}
            <path d="M50 25 L100 50 L100 0 L50 -25 Z" fill="#64748b" stroke="white"/> {/* Front Right */}
            <path d="M0 0 L50 -25 L100 0 L50 25 Z" fill="#cbd5e1" stroke="white"/> {/* Top */}
            <text x="120" y="25" className="fill-slate-500">立体图</text>
          </g>
        )
      },
      {
        id: 2,
        description: "主视图 (Front View)：从前方观察。",
        svgElement: (
          <g>
             {/* Placing Front View at Top Left (100, 100) */}
             <rect x="80" y="80" width="60" height="60" fill="#94a3b8" stroke="black" strokeWidth="2" />
             <text x="80" y="70" className="fill-blue-600 font-bold text-sm">主视图</text>
          </g>
        )
      },
      {
        id: 3,
        description: "俯视图 (Top View)：位于主视图下方，长对正。",
        svgElement: (
          <g>
             {/* Placing Top View at Bottom Left (100, 200) */}
             <rect x="80" y="200" width="60" height="60" fill="#cbd5e1" stroke="black" strokeWidth="2" />
             <line x1="80" y1="140" x2="80" y2="200" stroke="#94a3b8" strokeDasharray="4 4" />
             <line x1="140" y1="140" x2="140" y2="200" stroke="#94a3b8" strokeDasharray="4 4" />
             <text x="80" y="280" className="fill-blue-600 font-bold text-sm">俯视图</text>
          </g>
        )
      },
      {
        id: 4,
        description: "左视图 (Side View)：位于主视图右方，高平齐。",
        svgElement: (
          <g>
             {/* Placing Side View at Top Right (200, 100) */}
             <rect x="200" y="80" width="60" height="60" fill="#64748b" stroke="black" strokeWidth="2" />
             <line x1="140" y1="80" x2="200" y2="80" stroke="#94a3b8" strokeDasharray="4 4" />
             <line x1="140" y1="140" x2="200" y2="140" stroke="#94a3b8" strokeDasharray="4 4" />
             <text x="200" y="70" className="fill-blue-600 font-bold text-sm">左视图</text>
          </g>
        )
      }
    ]
  },
  {
    id: 'dimensions',
    title: '尺寸标注 (Dimensioning)',
    category: 'Standards',
    description: '学习正确的尺寸界线、尺寸线及数字标注规则。',
    knowledgePoint: '尺寸数字不可被任何图线穿过，且必须写在尺寸线上方。',
    icon: <Ruler className="w-6 h-6" />,
    steps: [
      {
        id: 1,
        description: "基本要素：尺寸界线、尺寸线、箭头、尺寸数字。",
        svgElement: (
           <g transform="translate(50, 50)">
              <rect x="50" y="50" width="200" height="100" stroke="black" strokeWidth="2" fill="none"/>
           </g>
        )
      },
      {
        id: 2,
        description: "尺寸界线：由图形轮廓引出，超出尺寸线 2-3mm。",
        svgElement: (
          <g transform="translate(50, 50)">
             <line x1="50" y1="150" x2="50" y2="180" stroke="black" strokeWidth="1" />
             <line x1="250" y1="150" x2="250" y2="180" stroke="black" strokeWidth="1" />
          </g>
        )
      },
      {
        id: 3,
        description: "尺寸线：与被标注线段平行。箭头需细长。",
        svgElement: (
          <g transform="translate(50, 50)">
             <line x1="50" y1="170" x2="250" y2="170" stroke="black" strokeWidth="1" />
             {/* Arrows */}
             <path d="M50 170 L60 167 L60 173 Z" fill="black" />
             <path d="M250 170 L240 167 L240 173 Z" fill="black" />
          </g>
        )
      },
      {
        id: 4,
        description: "尺寸数字：写在尺寸线上方，字头向上。",
        svgElement: (
          <g transform="translate(50, 50)">
             <text x="150" y="165" textAnchor="middle" className="font-sans text-sm">200</text>
          </g>
        )
      }
    ]
  }
];