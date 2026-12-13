import { Type } from "@angular/core";
import { codeFile } from "./codeFile";
import { Descbtion } from "./describtion";

export interface Guide {
    id: number;
    categoryId: number;
    title: string;
    describtion: Descbtion[];
    exampleTask: codeFile[];
    htmlTask: Type<any> | null;
}