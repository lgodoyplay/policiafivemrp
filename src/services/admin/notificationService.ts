import type { Notification } from '@/types/dashboard'

const notificationsMock: Notification[] = [
  { id: 'not-1', titulo: 'Atualizacao do sistema', descricao: 'Novos widgets administrativos estao disponiveis.', tipo: 'sistema', lida: false, horario: 'Agora' },
  { id: 'not-2', titulo: 'Aprovacao pendente', descricao: 'Existem candidatos aguardando validacao final.', tipo: 'aprovacao', lida: false, horario: '15 min' },
  { id: 'not-3', titulo: 'Alerta operacional', descricao: 'Uma investigacao exige revisao prioritaria.', tipo: 'alerta', lida: true, horario: '1 h' },
]

export const notificationService = {
  async getNotifications(): Promise<Notification[]> {
    return Promise.resolve(notificationsMock)
  },
}
