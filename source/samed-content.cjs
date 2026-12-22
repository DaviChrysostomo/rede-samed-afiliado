const care = [
  ['Carencia_Zero_Relogio', 'Carência zero', 'Use os benefícios após a ativação da assinatura.'],
  ['Cobertura_Nacional_Localizacao', 'Cobertura nacional', 'Consulte os prestadores disponíveis na sua região.'],
  ['Todas_as_Idades_Familia', 'Para todas as idades', 'Conheça as opções de assinatura para cada pessoa da família.'],
  ['Marcacao_Facil_Telefone', 'Agendamento simples', 'Encontre uma unidade ou consulte as opções de atendimento online.']
];

const benefits = [
  ['Cobertura_Nacional_e_Carencia_Zero', 'Cobertura nacional e carência zero', 'Consulte a rede na sua cidade e use os serviços disponíveis após a ativação.'],
  ['Telemedicina_24h_e_Especialistas', 'Telemedicina 24h e especialistas', 'Plantão médico online e atendimento agendado com especialidades.'],
  ['Consultas_e_Exames', 'Consultas e exames', 'Busque prestadores com condições de atendimento pela rede de benefícios.'],
  ['Bem_Estar_e_Vacinas', 'Bem-estar e vacinas', 'Consulte os serviços de prevenção e as condições disponíveis na rede.'],
  ['Cobertura_Odontologica', 'Cobertura odontológica', 'Confira os procedimentos e os prestadores odontológicos disponíveis.'],
  ['Reembolso_de_Internacao', 'Reembolso de internação', 'Benefício do Plus sujeito às regras, limites e documentos previstos na contratação.'],
  ['Checkup_Anual_Completo', 'Check-up anual completo', 'Benefício do Plus conforme a relação de exames e as condições contratadas.'],
  ['Seguro_de_Vida_e_Funeral', 'Seguro de vida e assistência funeral', 'Benefícios do Plus sujeitos às condições e limites aplicáveis.'],
  ['Descontos_em_Farmacias', 'Descontos em farmácias', 'Consulte os estabelecimentos participantes e os medicamentos elegíveis.']
];

const specialty = ['Clínica geral','Cardiologia','Dermatologia','Ginecologia','Pediatria','Psicologia'];
const planRows = [
  ['Carência zero e rede nacional','Inclusas','Inclusas'],
  ['Plantão online e 27 especialidades agendadas','Inclusos','Inclusos'],
  ['Psicologia, psiquiatria e nutrição','Conforme agendamento','Conforme agendamento'],
  ['Consultas e exames presenciais','Com coparticipação','Com coparticipação'],
  ['Atendimento odontológico','Conforme condições','Conforme condições'],
  ['Bem-estar e vacinas','Consulte disponibilidade','Consulte disponibilidade'],
  ['Descontos em farmácias','Em estabelecimentos participantes','Em estabelecimentos participantes'],
  ['Reembolso de internação','—','Conforme contrato'],
  ['Check-up anual','—','Incluso'],
  ['Seguro de vida','—','Conforme contrato'],
  ['Assistência funeral','—','Conforme contrato']
];
const homeFaq = [
  ['Existe carência?','A Rede Samed anuncia carência zero. O uso começa após a ativação, conforme as regras de cada benefício.'],
  ['Posso usar em outras cidades?','Sim. A rede tem atuação nacional. Consulte a ferramenta pública antes de se deslocar para conferir os prestadores disponíveis.'],
  ['Existe limite de idade?','A oferta atende todas as idades. Confira no checkout as condições de cadastro e de contratação para cada pessoa.'],
  ['Quanto custa a assinatura?','O Essencial parte de R$ 29,90 por mês. O checkout do parceiro apresenta os preços e condições vigentes antes do pagamento.'],
  ['Como funcionam as consultas?','O plantão online funciona 24 horas. Especialidades podem exigir agendamento e atendimentos presenciais podem ter coparticipação.'],
  ['Os exames presenciais têm custo adicional?','Exames presenciais podem ter coparticipação. Consulte a rede e confirme com o prestador o procedimento e o valor.'],
  ['Como funciona o atendimento odontológico?','Consulte os prestadores disponíveis e as condições dos procedimentos odontológicos antes de agendar.'],
  ['Qual é a diferença entre Essencial e Plus?','O Plus acrescenta check-up anual, reembolso de internação, seguro de vida e assistência funeral, observadas as condições contratuais.'],
  ['Como faço para assinar?','Escolha um plano no checkout da Rede Samed pelo link de parceiro. Revise a oferta e conclua a contratação diretamente no ambiente da Rede Samed.'],
  ['Qual a diferença para um plano de saúde?','A Rede Samed oferece uma assinatura de benefícios para a saúde, com serviços e condições próprios. A assinatura não substitui um plano de saúde convencional.']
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
module.exports = { care, benefits, specialty, planRows, homeFaq, internationalBenefits, internationalFaq };