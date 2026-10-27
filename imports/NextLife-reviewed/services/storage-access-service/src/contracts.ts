export const NEXTSTORAGE_PERMISSIONS = {
  upload: 'nextstorage.object.upload',
  view: 'nextstorage.object.view',
  download: 'nextstorage.object.download',
  delete: 'nextstorage.object.delete',
  share: 'nextstorage.object.share',
  backupManage: 'nextstorage.backup.manage',
  apiAdmin: 'nextstorage.api.admin',
  consoleAdmin: 'nextstorage.console.admin'
} as const;

export type NextStoragePermission = (typeof NEXTSTORAGE_PERMISSIONS)[keyof typeof NEXTSTORAGE_PERMISSIONS];

export interface StoragePrincipal {
  userId: string;
  username: string;
  email?: string;
  roles: string[];
  groups: string[];
}

export interface PresignUploadRequest {
  bucket: string;
  objectKey: string;
  contentType: string;
  sizeBytes: number;
  metadata?: Record<string, string>;
}

export interface PresignDownloadRequest {
  bucket: string;
  objectKey: string;
  disposition?: 'inline' | 'attachment';
}

export interface StorageObjectSummary {
  id: string;
  bucket: string;
  objectKey: string;
  sizeBytes: number;
  contentType?: string;
  ownerUserId?: string;
  createdAt: string;
}

export interface StorageShareRequest {
  bucket: string;
  objectKey: string;
  expiresAt?: string;
  allowedGroups?: string[];
  allowedUsers?: string[];
}

export interface NextLogStorageAuditEvent {
  module: 'nextdocs' | 'nextstorage' | string;
  eventType:
    | 'STORAGE_OBJECT_UPLOADED'
    | 'STORAGE_OBJECT_VIEWED'
    | 'STORAGE_OBJECT_DOWNLOADED'
    | 'STORAGE_OBJECT_DELETED'
    | 'STORAGE_OBJECT_SHARED'
    | 'STORAGE_BUCKET_CREATED'
    | 'STORAGE_BUCKET_POLICY_CHANGED'
    | 'STORAGE_CONSOLE_LOGIN_SUCCESS'
    | 'STORAGE_CONSOLE_LOGIN_FAILED'
    | 'STORAGE_API_ACCESS_DENIED';
  severity: 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';
  actorUserId?: string;
  actorUsername?: string;
  actorEmail?: string;
  resourceType: 'storage-object' | 'bucket' | 'share' | 'console-session';
  resourceId?: string;
  action: string;
  result: 'SUCCESS' | 'FAILED' | 'DENIED';
  requestIp?: string;
  userAgent?: string;
}

export function hasStoragePermission(principal: Pick<StoragePrincipal, 'roles'>, permission: NextStoragePermission): boolean {
  return principal.roles.includes('nextstorage.admin') || principal.roles.includes('nextstorage.api.admin') || principal.roles.includes(permission);
}
