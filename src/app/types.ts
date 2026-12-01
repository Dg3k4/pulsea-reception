export type Client = {
    id: number;
    name: string;
    phone: string;
    membership: {
        planId: number;
        endDate: string;
        visitsLeft: number | null;
    } | null;
    visits: string[];
};