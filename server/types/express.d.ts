export type RequestAuthUser = {
  uid: string;
  email: string;
  token: string;
};

declare global {
  namespace Express {
    interface Request {
      authUser?: RequestAuthUser;
    }
  }
}

export {};
