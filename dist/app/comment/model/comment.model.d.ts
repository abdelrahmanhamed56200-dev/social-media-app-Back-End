import { Schema, Types } from "mongoose";
export interface IComment {
    content: string;
    userId: Types.ObjectId;
    postId: Types.ObjectId;
}
export declare const Comment: import("mongoose").Model<IComment, {}, {}, {
    id: string;
}, import("mongoose").Document<unknown, {}, IComment, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, Schema<IComment, import("mongoose").Model<IComment, any, any, any, any, any, IComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IComment, import("mongoose").Document<unknown, {}, IComment, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<IComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    content?: import("mongoose").SchemaDefinitionProperty<string, IComment, import("mongoose").Document<unknown, {}, IComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, IComment, import("mongoose").Document<unknown, {}, IComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    postId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, IComment, import("mongoose").Document<unknown, {}, IComment, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<IComment & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IComment>, IComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=comment.model.d.ts.map