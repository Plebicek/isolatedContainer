# Worker
Jedná se o část OpenCodeTesteru, kde Worker slouží pro distribuvané spouštění kodu. 

## Architektura
Architektura vyplívá z Web-queue-worker. 

Worker bude zpracovávat příchozí data z Redis pub-sub. 
Worker pošlě výsledek testu na api web hook. 


