export interface PaginatedResult<T> {
  data: T[]; // 数据列表
  total: number; // 总条数
  pageNum: number; // 当前页码
  pageSize: number; // 每页条数
}
