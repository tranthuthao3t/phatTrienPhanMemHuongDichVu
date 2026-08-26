// path: crs-frontend/src/utils/notification.ts
// purpose: Wrapper thong bao message & notification tu Ant Design

import { message, notification } from 'antd';

export const notify = {
  success: (content: string) => {
    message.success(content);
  },
  error: (content: string) => {
    message.error(content);
  },
  warning: (content: string) => {
    message.warning(content);
  },
  info: (content: string) => {
    message.info(content);
  },
  alert: (title: string, description: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    notification[type]({
      message: title,
      description,
      placement: 'topRight',
    });
  },
};
