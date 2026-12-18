exports.handler = async (event) => {
  const TITULO = "Responder pesquisa BK G2 📋";
  const LINK_GMAIL = "https://mail.google.com/mail/u/0/#search/BK";
  const DESCRICAO = "Olá BKlover! Queremos saber o que podemos mudar e o que te faz retornar sempre em nossa loja :)\\n\\nPara fazer nossa pesquisa siga o passo a passo:\\n1. Entre no seu email cadastrado no aplicativo\\n2. Pesquise \"BK\" na barra de pesquisa\\n3. Procure o email com a frase: \"BK quer te ouvir!\"\\n4. Clique e faça sua avaliação :)\\n\\nAh! Essa pesquisa nos ajuda muito a saber como você cliente se sente em nossa loja.\\n\\nAbrir Gmail: " + LINK_GMAIL + "\\n\\nAtenciosamente, Equipe BK G2 :)";

  const agora = new Date();
  const evento = new Date(agora.getTime() + 24 * 60 * 60 * 1000);

  function fmt(d) {
    return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  const dtStart = fmt(evento);
  const dtStamp = fmt(agora);
  const dtEnd = fmt(new Date(evento.getTime() + 30 * 60 * 1000));

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BK G2//Pesquisa//PT-BR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:" + Date.now() + "@bkg2.pesquisa",
    "DTSTAMP:" + dtStamp,
    "DTSTART:" + dtStart,
    "DTEND:" + dtEnd,
    "SUMMARY:" + TITULO,
    "DESCRIPTION:" + DESCRICAO.replace(/\n/g, "\\n"),
    "URL:" + LINK_GMAIL,
    "BEGIN:VALARM",
    "TRIGGER:PT0M",
    "ACTION:DISPLAY",
    "DESCRIPTION:" + TITULO,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": "inline; filename=lembrete.ics",
      "Cache-Control": "no-cache"
    },
    body: ics
  };
};
