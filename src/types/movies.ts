export type Schedule = {
    time: string;
    days: string[]
}

export type Show = {
    id: number;
    url: string;
    name: string;
    type: string;
    language: string;
    genres: string[];
    status: string;
    runtime: number;
    averageRuntime: number;
    premiered: string;
    ended: string;
    officialSite?: string;
    schedule: Schedule;
    rating: {
        average: number;
    };
    image: {
        medium: string;
        original: string;
    };
    summary: string;
}

export type Movie = {
    score: number;
    show: Show;
}

export type PaginatedResponse<T> = {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
};