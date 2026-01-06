import { APIGatewayProxyHandler } from 'aws-lambda';
import { getContacts } from '../services/dynamodb';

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

    const contacts = await getContacts(userId);

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contacts),
    };
  } catch (error) {
    console.error('Error retrieving contacts:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Could not retrieve contacts' }),
    };
  }
};
