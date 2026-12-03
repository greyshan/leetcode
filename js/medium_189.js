let rotate = function (nums, k) {
  let n = nums.length;
  k = k % n;

  let result = new Array(n);

  for (let i = 0; i < n; i++) {
    let newIndex = (i + k) % n;
    result[newIndex] = nums[i];
  }

  for (let i = 0; i < n; i++) {
    nums[i] = result[i];
  }
};
