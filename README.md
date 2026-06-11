# Studio 420 Hairstyle — Website

Site profissional para a barbearia Studio 420 Hairstyle em Curitiba.

## Funcionalidades

- Design dark mode com paleta da marca (preto, amarelo, laranja, branco)
- Seções: Hero, Sobre, Serviços, Vídeos, Curso, Agendamento (esqueleto), Contato
- Agendamento via WhatsApp (versão esqueleto — sistema completo em breve)

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Deploy no GitHub Pages

O site é exportado como HTML estático (`output: 'export'`). O deploy é automático via GitHub Actions ao fazer push na branch `main` ou `master`.

### Passos

1. Crie um repositório no GitHub (ex: `studio420`)
2. Envie o código:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/studio420.git
   git push -u origin master
   ```
3. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**
4. Após o workflow rodar, o site ficará em:
   `https://SEU-USUARIO.github.io/studio420/`

### Build local (simulando GitHub Pages)

```bash
set NEXT_PUBLIC_BASE_PATH=/studio420
npm run build
```

A pasta `out/` conterá os arquivos estáticos.

## Personalização

- **Serviços e preços**: `src/lib/constants.ts`
- **Horários**: `BUSINESS_HOURS` em `constants.ts`
- **Vídeos**: substitua `youtubeId` em `HAIRCUT_VIDEOS`
- **Logo**: `public/logo.png`

## Próximas etapas

- [ ] Definir fluxo de agendamento com o cliente
- [ ] Integração Google Calendar
- [ ] Vídeos reais do YouTube/Instagram
- [ ] Domínio personalizado (ex: studio420hairstyle.com.br)
