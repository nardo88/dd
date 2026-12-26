const S3_ENDPOINT = process.env.S3_ENDPOINT
const BUCKET_NAME = process.env.BUCKET_NAME

export const getFilePath = (path: string) => `${S3_ENDPOINT}/${BUCKET_NAME}/${path}`
