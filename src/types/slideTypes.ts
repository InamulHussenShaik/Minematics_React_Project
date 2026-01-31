export interface SlideData {
    title: string;
    content: string;
    slideNumber: number;
}

export interface SlideNode {
    id: string;
    type: 'slide';
    position: { x: number; y: number };
    data: SlideData;
}
