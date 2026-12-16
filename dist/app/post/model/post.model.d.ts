import { Schema, Types } from "mongoose";
export interface IPost {
    content: string;
    userId: Types.ObjectId;
    commentsCount: number;
    reactionsCount: number;
    allowsComments: boolean;
}
export declare const Post: import("mongoose").Model<IPost, {}, {}, {
    id: string;
}, import("mongoose").Document<unknown, {}, IPost, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, Schema<IPost, import("mongoose").Model<IPost, any, any, any, any, any, IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IPost, import("mongoose").Document<unknown, {}, IPost, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    content?: import("mongoose").SchemaDefinitionProperty<string, IPost, import("mongoose").Document<unknown, {}, IPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, IPost, import("mongoose").Document<unknown, {}, IPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    commentsCount?: import("mongoose").SchemaDefinitionProperty<number, IPost, import("mongoose").Document<unknown, {}, IPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    reactionsCount?: import("mongoose").SchemaDefinitionProperty<number, IPost, import("mongoose").Document<unknown, {}, IPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    allowsComments?: import("mongoose").SchemaDefinitionProperty<boolean, IPost, import("mongoose").Document<unknown, {}, IPost, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IPost>, IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=post.model.d.ts.map