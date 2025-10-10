import { APIGatewayProxyResult } from 'aws-lambda';

export const success = <T>(data : T, statusCode = 200) : APIGatewayProxyResult => ({
    statusCode,
    body : JSON.stringify({ success : true, data }),
});

export const error = (message : string, statusCode = 500 ) : APIGatewayProxyResult => ({
    statusCode,
    body : JSON.stringify({ success : false, message }),
});