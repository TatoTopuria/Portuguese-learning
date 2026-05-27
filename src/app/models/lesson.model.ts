export interface Resource {
  readonly title: string;
  readonly url: string;
  readonly type: 'article' | 'video' | 'course';
}

export interface Lesson {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly theory: string;
  readonly resources: readonly Resource[];
  readonly homework: string;
}

export interface Volume {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly lessons: readonly Lesson[];
}

export interface Curriculum {
  readonly title: string;
  readonly volumes: readonly Volume[];
}
