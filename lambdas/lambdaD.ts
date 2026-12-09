/* eslint-disable import/extensions, import/no-absolute-path */
import { Handler } from "aws-lambda";
import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { unmarshall } from "@aws-sdk/util-dynamodb";
import { Order } from "../shared/types";
import { DynamoDBStreamHandler } from "aws-lambda";

export const handler: Handler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  for (const record of event.Records) {
    if (record.eventName === "INSERT" && record.dynamodb?.NewImage) {
      const order = unmarshall(
        record.dynamodb.NewImage as any
      ) as Order;

      console.log(order.detail.eventId);
      console.log(order.detail.quantity);
    }
  }
};
