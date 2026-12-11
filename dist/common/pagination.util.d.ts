export declare const MAX_LIMIT = 50;
export declare function parsePagination(page?: string, limit?: string): {
    page: number;
    limit: number;
};
export declare function paginate<T>(items: T[], page: number, limit: number): {
    data: T[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};
