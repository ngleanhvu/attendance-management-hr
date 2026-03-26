
  export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
  }

  export interface ErrorResponse {
      errorCode:string,
      statusCode: number,
      timeStamp: Date,
      message: string
  }
