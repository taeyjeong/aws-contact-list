import { APIGatewayProxyHandler } from 'aws-lambda';
import { updateContact } from '../services/dynamodb';

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    // Extract userId from Cognito claims
    const userId = event.requestContext.authorizer?.claims?.sub;
    
    if (!userId) {
      return {
        statusCode: 401,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Unauthorized' }),
      };
    }

    const id = event.pathParameters?.id;
    const body = JSON.parse(event.body || '{}');
    
    if (!id) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Missing id parameter' }),
      };
    }

    const updated = await updateContact(userId, id, body);

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updated),
    };
  } catch (error) {
    console.error('Error updating contact:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Could not update contact' }),
    };
  }
};
