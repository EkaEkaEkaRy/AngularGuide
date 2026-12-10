import { Type } from "@angular/core";
import { codeFile } from "./codeFile";

export interface Guide {
    id: number;
    categoryId: number;
    title: string;
    describtion: string;
    exampleTask: codeFile[];
    htmlTask: Type<any>;
}