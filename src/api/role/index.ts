import  request  from "@/utils/request";
import type { roleListResponseData } from "./type";

export const getRoleList = ()=>request.get<any,roleListResponseData>("/manage/role/list")