import { DynamoDB } from 'aws-sdk';
import { Contact } from '../types/Contact';

const dynamodb = new DynamoDB.DocumentClient();
const TABLE_NAME = process.env.CONTACTS_TABLE!;

export const createContact = async (contact: Contact) => {
  await dynamodb.put({
    TableName: TABLE_NAME,
    Item: contact,
  }).promise();
  return contact;
};

export const getContacts = async (userId: string) => {
  const result = await dynamodb.query({
    TableName: TABLE_NAME,
    KeyConditionExpression: 'userId = :userId',
    ExpressionAttributeValues: {
      ':userId': userId,
    },
  }).promise();
  return result.Items as Contact[];
};

export const getContact = async (userId: string, id: string) => {
  const result = await dynamodb.get({
    TableName: TABLE_NAME,
    Key: { userId, id },
  }).promise();
  return result.Item as Contact | undefined;
};

export const updateContact = async (userId: string, id: string, updates: Partial<Contact>) => {
  const result = await dynamodb.update({
    TableName: TABLE_NAME,
    Key: { userId, id },
    UpdateExpression: 'set #name = :name, email = :email, phone = :phone, updatedAt = :updatedAt',
    ExpressionAttributeNames: {
      '#name': 'name',
    },
    ExpressionAttributeValues: {
      ':name': updates.name,
      ':email': updates.email,
      ':phone': updates.phone || '',
      ':updatedAt': new Date().toISOString(),
    },
    ReturnValues: 'ALL_NEW',
  }).promise();
  return result.Attributes as Contact;
};

export const deleteContact = async (userId: string, id: string) => {
  await dynamodb.delete({
    TableName: TABLE_NAME,
    Key: { userId, id },
  }).promise();
};
