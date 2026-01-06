import { APIGatewayProxyHandler } from 'aws-lambda';
import { getContact } from '../services/dynamodb';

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
    
    if (!id) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Missing id parameter' }),
      };
    }

    const contact = await getContact(userId, id);

    if (!contact) {
      return {
        statusCode: 404,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Contact not found' }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contact),
    };
  } catch (error) {
    console.error('Error retrieving contact:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Could not retrieve contact' }),
    };
  }
};
