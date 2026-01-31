import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { SlideData } from '../types/slideTypes';

export const SLIDE_WIDTH = 400;
export const SLIDE_HEIGHT = 280;

const SlideNode = memo(({ data, selected }: NodeProps<{ data: SlideData }>) => {
    const slideData = data as unknown as SlideData;

    return (
        <div
            className={`slide-node ${selected ? 'slide-node--selected' : ''}`}
            style={{ width: SLIDE_WIDTH, height: SLIDE_HEIGHT }}
        >
            <div className="slide-node__header">
                <span className="slide-node__number">{slideData.slideNumber}</span>
                <h3 className="slide-node__title">{slideData.title}</h3>
            </div>
            <div className="slide-node__content">
                <p>{slideData.content}</p>
            </div>
            <Handle
                type="source"
                position={Position.Right}
                className="slide-node__handle"
            />
            <Handle
                type="target"
                position={Position.Left}
                className="slide-node__handle"
            />
        </div>
    );
});

SlideNode.displayName = 'SlideNode';

export default SlideNode;
