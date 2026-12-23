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
  ["O que está incluído na assinatura?","Essencial e Plus oferecem plantão médico online 24h, 27 especialidades por agendamento, psicologia, psiquiatria, nutrição, atendimento odontológico, descontos em medicamentos e acesso à rede presencial. O Plus acrescenta check-up anual, reembolso de internação, seguro de vida e assistência funeral, conforme o contrato."],
  ["Como funciona o atendimento médico?","Use o plantão médico online 24h pela área do cliente. Para especialidades como cardiologia, dermatologia, ginecologia e pediatria, agende o atendimento.","faq-atendimento-medico"],
  ["Existem valores além da mensalidade?","O Essencial custa R$ 29,90 e o Plus, R$ {{plus}}, por mês e por pessoa. Consultas e exames presenciais têm coparticipação, que varia conforme o serviço e o prestador. Confira o valor na unidade antes de agendar.","faq-coparticipacao"],
  ["Como usar o atendimento psicológico?","No Essencial e no Plus, psicologia e psiquiatria funcionam por agendamento. Consulte na área do cliente o formato, os horários, a frequência e eventual cobrança por sessão.","faq-psicologia"],
  ["Há carência?","A oferta anuncia carência zero após a ativação. Atendimentos agendados dependem dos horários disponíveis de cada serviço."],
  ["Como funciona o cancelamento?","O contrato informa como solicitar o cancelamento, os prazos e eventuais cobranças. Se já assinou, consulte sua modalidade na área do cliente da Rede Samed."],
  ["Como faço para contratar?","Escolha o Essencial ou o Plus, preencha o cadastro no ambiente da Rede Samed e revise o valor e as condições antes de pagar."],
  ["Posso fazer consultas e exames presenciais?","Sim, conforme a disponibilidade na rede da sua cidade. A unidade informa se realiza a consulta ou o exame pela sua modalidade e qual é o valor da coparticipação."],
  ["Como encontro hospitais, clínicas e laboratórios?","Informe a cidade e o procedimento ao consultar a Rede Samed. A unidade confirma quais serviços oferece pela sua modalidade. <a class=\"text-link\" href=\""+networkDirectory+"\" target=\"_blank\" rel=\"noopener\">Consulte a rede de consultas</a> ou <a class=\"text-link\" href=\""+examDirectory+"\" target=\"_blank\" rel=\"noopener\">a rede de exames</a>."],
  ["Posso contratar para alguém da minha família?","O valor é por pessoa. No cadastro, a Rede Samed informa os dados necessários para cada familiar e o valor total."],
  ["A Rede Samed é um plano de saúde convencional?","A Rede Samed oferece uma assinatura de benefícios de saúde com regras próprias de uso, rede e coparticipação. Internação e pronto-socorro seguem condições específicas. O reembolso de internação do Plus segue o contrato."]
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
