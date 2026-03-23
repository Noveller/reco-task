import axios, {type AxiosInstance, type AxiosResponse} from "axios";

type AppRequestBody = {
    appName: string;
    category: string;
    pageNumber: number;
    pageSize: number;
}

export interface App {
    appId: string;
    appName: string;
    appSources: string[];
    category: string;
}

interface AppResponse {
    appRows: App[],
    totalCount: number,
}

class ApiService {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: 'https://recotest.pythonanywhere.com'
        })
    }

    async fetchApps(params: AppRequestBody): Promise<AxiosResponse<AppResponse>> {
        return this.client.put<AppResponse>('/api/v1/app-service/get-apps', params);
    }
}

export default new ApiService();