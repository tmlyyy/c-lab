# Privacy / Privacidade

C Lab has no account system or analytics. The editor passes C text to local Workers. The application does not upload drafts, output or grades. It fetches static files, including the compiler and optional style runtime. A host can process IP addresses, timestamps, URLs and browser information under its own retention policy. External links lead to separate services.

Drafts, progress timestamps, last exercise, language, panel size and preferences persist in localStorage under `c-lab-v1` until cleared, evicted or overwritten. There is no encryption or server backup. Other scripts on the same origin and users of the same browser profile can read this state. Avoid secrets and shared profiles. Clearing site data erases progress. Storage restrictions can prevent saving. A new origin starts separate storage.

## Português

O C Lab não exige conta nem usa análise de audiência. O código vai para Workers locais. A aplicação não envia rascunhos, resultados ou notas ao servidor. O navegador solicita arquivos estáticos, inclusive o compilador e o verificador opcional. O provedor pode processar IP, horários, URLs e informações do navegador conforme sua política. Links externos levam a outros serviços.

Rascunhos, datas de progresso, último exercício, idioma, tamanho do painel e preferências ficam no localStorage, na chave `c-lab-v1`, até exclusão, remoção pelo navegador ou substituição. Não há criptografia nem backup remoto. Outros scripts da mesma origem e quem usa o mesmo perfil podem ler os dados. Evite segredos e perfis compartilhados. Limpar os dados do site apaga o progresso. O navegador pode bloquear a gravação. Mudar a origem inicia um armazenamento separado.
