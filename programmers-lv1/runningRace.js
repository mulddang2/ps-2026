function solution(players, callings) {
  const rankMap = new Map();

  // 1. 현재 등수를 인덱스에 저장
  for (let i = 0; i < players.length; i++) {
    rankMap.set(players[i], i);
  }

  // 2. 호명할 때, 듣수 변환 playersMap 갱신
  for (const name of callings) {
    const currentIdx = rankMap.get(name);
    const frontIdx = currentIdx - 1;
    const frontPlayer = players[frontIdx];

    // 배열 위치 교환
    players[frontIdx] = name;
    players[currentIdx] = frontPlayer;

    // 맵의 등수 정보 갱신
    rankMap.set(name, frontIdx);
    rankMap.set(frontPlayer, currentIdx);
  }

  return players;
}

console.log(
  solution(
    ['mumu', 'soe', 'poe', 'kai', 'mine'],
    ['kai', 'kai', 'mine', 'mine'],
  ),
);
