const networkDirectory = 'https://clientes.redesamed.com.br/telemedicina/consultas/publico';
const examDirectory = 'https://clientes.redesamed.com.br/telemedicina/exames/publico';

const specialty = ['Clínica geral','Cardiologia','Dermatologia','Ginecologia','Pediatria'];
const planBenefits = [
  { label:'Bem-estar e vacinas', detail:'conforme disponibilidade' },
  { label:'Consultas e exames presenciais', detail:'com coparticipação' },
  { label:'Plantão online 24h e 27 especialidades', detail:'especialidades por agendamento' },
  { label:'Psicologia, psiquiatria e nutrição', detail:'por agendamento' },
  { label:'Atendimento odontológico', detail:'conforme condições da rede' },
  { label:'Descontos em medicamentos', detail:'em farmácias participantes' },
  { label:'Carência zero e rede nacional', detail:'após ativação' },
  { label:'Check-up anual', plusOnly:true },
  { label:'Reembolso de internação', plusOnly:true },
  { label:'Seguro de vida até R$ 5.000', plusOnly:true },
  { label:'Assistência funeral até R$ 3.000', plusOnly:true }
];
const homeFaq = [
  ["Psicologia, psiquiatria e nutrição estão nos dois planos?","Sim. No Essencial e no Plus, esses atendimentos são agendados. A Rede Samed informa os horários, o formato, a frequência e eventual cobrança por sessão."],
  ["Quais especialidades médicas posso agendar?","A oferta anuncia 27 especialidades agendadas, como cardiologia, dermatologia e pediatria. O plantão médico online funciona 24h."],
  ["Quanto custa cada modalidade?","O Essencial custa R$ 29,90 e o Plus, R$ {{plus}}, por mês e por pessoa. Consultas e exames presenciais têm coparticipação conforme o procedimento e o prestador."],
  ["Como encontro hospitais, clínicas e laboratórios?","<a class=\"text-link\" href=\""+networkDirectory+"\" target=\"_blank\" rel=\"noopener\">Busque hospitais e clínicas</a> ou <a class=\"text-link\" href=\""+examDirectory+"\" target=\"_blank\" rel=\"noopener\">pesquise laboratórios e exames</a>. Informe a cidade e o procedimento. A unidade confirma as opções disponíveis pela sua modalidade."],
  ["O que o Plus acrescenta?","O Plus reúne os benefícios do Essencial, mais check-up anual, reembolso de internação, seguro de vida e assistência funeral, conforme as condições do contrato."],
  ["Quando posso usar? Tem carência?","A oferta anuncia carência zero após a ativação. Os atendimentos agendados seguem os horários disponíveis de cada serviço."],
  ["Posso contratar para alguém da família?","O preço do plano individual é por pessoa. O cadastro informa como contratar para cada familiar, quais dados são exigidos e o valor total."],
  ["Como faço para contratar?","Escolha o Essencial ou o Plus e preencha o cadastro no checkout da Rede Samed. Você pode revisar os valores e as condições antes de pagar."],
  ["Como funciona o cancelamento?","O contrato informa os prazos, eventuais cobranças e como solicitar o cancelamento. Se já assinou, consulte sua modalidade na área do cliente da Rede Samed."],
  ["A Rede Samed é um plano de saúde convencional?","A Rede Samed vende uma assinatura de benefícios de saúde com regras próprias de uso, rede e coparticipação. Internação e pronto-socorro seguem condições específicas. O Plus prevê reembolso de internação conforme o contrato."]
];
const internationalBenefits = [
  ['Atendimento_Internacional','Atendimento em mais de 12 países','Confira se seu destino é atendido e quais serviços estão disponíveis antes de viajar.'],
  ['Clinica_Online_24h','Clínica online 24h','Acesse o plantão médico pela internet. Especialidades dependem de agendamento.'],
  ['Atendimento_Psicologico','Atendimento psicológico','Consulte os horários e as condições para agendar o atendimento.'],
  ['Reembolso_Internacao','Reembolso de internação','Confira os critérios de elegibilidade, limites e documentos previstos nas condições do serviço.'],
  ['Estetoscopio','Descontos em medicamentos','Consulte os parceiros, os medicamentos elegíveis e as regras locais aplicáveis.'],
  ['Cuidado_e_Protecao','Assistência funeral','Benefício sujeito às coberturas, aos limites e às condições da oferta contratada.']
];
const internationalFaq = [
  ['Em quais países posso usar?','A Rede Samed anuncia atendimento em mais de 12 países. Confirme a lista vigente, a disponibilidade e as regras do seu destino diretamente com a Rede Samed.'],
  ['O plantão online tem horário fixo?','O plantão médico online funciona 24 horas. As consultas com especialistas e o atendimento psicológico seguem suas próprias regras de agendamento.'],
  ['Como funciona o reembolso por internação?','O reembolso depende do contrato, do evento e da documentação. Confira os critérios e limites antes de contratar.'],
  ['Posso contar com os mesmos benefícios em todos os destinos?','A disponibilidade pode variar conforme o local, o plano e o serviço. Revise a oferta internacional e as condições aplicáveis ao destino.']
];
module.exports = { specialty, planBenefits, homeFaq, internationalBenefits, internationalFaq, networkDirectory, examDirectory };
