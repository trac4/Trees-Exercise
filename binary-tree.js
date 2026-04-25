/** BinaryTreeNode: node for a general tree. */

class BinaryTreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinaryTree {
  constructor(root = null) {
    this.root = root;
  }

  /** minDepth(): return the minimum depth of the tree -- that is,
   * the length of the shortest path from the root to a leaf. */

  minDepth() {
    if (this.root === null) return 0;
    let queue = [this.root];
    let depth = 1; //despite starting at root, it is to be considered depth of 1
    let count = 1; //currently counts how many things are in a particular depth
    let addToQueue = []; //child nodes of a particular node are added here

    while (queue.length) {
      let current = queue.shift();
      count--;

      //loop breaks if a leaf node is detected (has no child nodes)
      if (current.left === null && current.right === null) break;
      
      // child nodes at a particular depth added here
      if (current.left){ 
        addToQueue.push(current.left);
        }
      if (current.right){
        addToQueue.push(current.right);
        }
      
      //once count reduces to zero the child nodes are pushed to the cue, the count becomes the amount of nodes added to queue, and depth count increases by one.
      if (count === 0) {
        count = addToQueue.length;
        for(let nodes of addToQueue) queue.push(nodes);
        addToQueue = [];
        depth++;
      }
      
    }
    return depth;
  }

  /** maxDepth(): return the maximum depth of the tree -- that is,
   * the length of the longest path from the root to a leaf. */

  maxDepth() {
    if (this.root === null) return 0;
    let queue = [this.root];
    let depth = 1; //despite starting at root, it is to be considered depth of 1
    let count = 1; //currently counts how many things are in a particular depth
    let addToQueue = []; //child nodes of a particular node are added here

    while (queue.length) {
      let current = queue.shift();
      count--;

      
      // child nodes at a particular depth added to waitlist
      if (current.left){ 
        addToQueue.push(current.left);
        }
      if (current.right){
        addToQueue.push(current.right);
        }
      
      //once count reduces to zero, loop breaks if waitlist is empty too, otherwise the child nodes are pushed to the queue, the count becomes the amount of nodes added to queue, and depth count increases by one.
      if (count === 0 && addToQueue.length===0) {
        break;
      }else if(count === 0){
        count = addToQueue.length;
        for(let nodes of addToQueue) queue.push(nodes);
        addToQueue = [];
        depth++;
        
      }

      // if (addToQueue.length === 0) {
      //   break;
      // }else{
      //   count = addToQueue.length;
      //   for(let nodes of addToQueue) queue.push(nodes);
      //   addToQueue = [];
      //   depth++;
      // }
      
    }
    return depth;
  }

  /** maxSum(): return the maximum sum you can obtain by traveling along a path in the tree.
   * The path doesn't need to start at the root, but you can't visit a node more than once. */

  maxSum() {
    //initialize max at -Infinity so that negative numbers can be returned if they so happen to be the max
    let max = -Infinity;
    let root = this.root;
    if (!this.root) return 0;

    //recursive post order DFS, reach the bottom of the tree before dealing with a node, go back up as needed
    function postDFS(root) {
      //base case: return up if at a null
      if(!root) return 0;

      //not at a nnull? go down a level
      let leftSide = Math.max(0,postDFS(root.left));
      let rightSide = Math.max(0,postDFS(root.right));

      //when at a node, update max value if it is greater than the max
      if (root.val > max) max = root.val;

      //when at the node, sum its left and right sides with its val and update max if greater than it
      if(leftSide + root.val + rightSide > max) max = leftSide + root.val + rightSide;
      
      //picks the side of the greater value, adds the node's value, and returns the sum up to a higher level (as long as it is greater than 0, otherwise 0 will be chosen instead due to the Math.max() method).
      return Math.max(leftSide,rightSide) + root.val;

    }
    
    
    postDFS(root);

    return max;
  }

  /** nextLarger(lowerBound): return the smallest value in the tree
   * which is larger than lowerBound. Return null if no such value exists. */

  nextLarger(lowerBound) {
    //handles empty trees immediately
    if (this.root === null) return null;
    
    let closest = Infinity;
    let stack = [this.root];

    while (stack.length) {
      let current = stack.pop();

      //all values below lower bound are disregarded, closest remains current value
      if (lowerBound > current.val) {
        closest = closest;
      }else if(lowerBound < current.val && closest > current.val){
        // if lowerBound < current.val < closest, then...
          closest = current.val;
      }

      // child nodes added to stack
      if (current.left){ 
        stack.push(current.left);
        }
      if (current.right){
        stack.push(current.right);
        }
    }

    //closest being infinity means no value exceeds lower bound, null will be returned if this is true, otherwise return closest.
    return closest === Infinity? null: closest

  }

  /** Further study!
   * areCousins(node1, node2): determine whether two nodes are cousins
   * (i.e. are at the same level but have different parents. ) */

  areCousins(node1, node2) {
    if (this.root === null) return 0;
    let queue = [this.root];
    let depth = 1; //despite starting at root, it is to be considered depth of 1
    let count = 1; //currently counts how many things are in a particular depth
    let addToQueue = []; //child nodes of a particular node are added here

    while (queue.length) {
      let current = queue.shift();
      count--;

      
      // sibling nodes are pushed into waitlist in a subarray
      addToQueue.push(new Array(current.left, current.right));

      // only runs once when going down first depth, flattens waitlist to be one depth and removes any null "nodes" where they only point to a null object. remaining nodes are spread into queue, count equates to nodes in queue, and waitlist is emptied.
      if(depth === 1) {
        addToQueue = addToQueue.flat(Infinity);
        addToQueue=addToQueue.filter(function(node) {
          return node !== null;
        });
        queue = [...addToQueue];
        depth++;
        addToQueue = [];
        count = queue.length;
        continue; //skip to next iteration
      }
      

      if(count === 0) {
        //false is returned if both nodes are in any one subarray in the waitlist (indicates they are siblings).
        for (let subarray of addToQueue) {
          if(subarray.includes(node1) && subarray.includes(node2)) return false;
        }

        //waitlist is flattened to have 0 depth, filtered to remove any dead nodes (nodes of a null object), than spread to queue before it is emptied. count is now queue's new length.
        addToQueue=addToQueue.flat();
        if (addToQueue.includes(node1) && addToQueue.includes(node2)) return true;
        addToQueue=addToQueue.filter(function(node) {
          return node !== null;
        });
        queue = [...addToQueue];
        count = queue.length;
        addToQueue = [];

      }
      
    }
    return false;
  }

  /** Further study!
   * serialize(tree): serialize the BinaryTree object tree into a string. */

  //works, keep
  static serialize(tree) {
    let arr = [];
    let str = '';
    function dfsGrabValues(node) {
      //base case, pushes null to array if node is null (AKA not a real node)
      if(node === null) {
        arr.push(null);
        return null
      }

      arr.push(node.val);
      dfsGrabValues(node.left);
      dfsGrabValues(node.right);



    }

    dfsGrabValues(tree.root);
    for (let element of arr){
      str+=` ${element},`;
    }
    console.log(arr)
    return str;
  }

  /** Further study!
   * deserialize(stringTree): deserialize stringTree into a BinaryTree object. */

  static deserialize(stringTree) {
    //correction so that array looks like the one in the serialized function before it was converted to a string
    let arr = stringTree.split(', ');
    let idx = 0;
    function dfsTreeRebuild() {
      let curVal = arr[idx];
      //base case: if value is null, move on to the right side of the tree.
      if (curVal.includes('null')) {
        idx++;
        return null;
      }

      idx++;
      //nodes are made with child nodes added recursively.
      let newNode = new BinaryTreeNode(Number(curVal))
      newNode.left= dfsTreeRebuild()
      newNode.right= dfsTreeRebuild()

      return (newNode);
    }

    //after all nodes are made, binary tree is recreated with the very first node set as root.
    return new BinaryTree(dfsTreeRebuild())
  }

  /** Further study!
   * lowestCommonAncestor(node1, node2): find the lowest common ancestor
   * of two nodes in a binary tree. */

  lowestCommonAncestor(node1, node2) {
    // let queue = [this.root];
    // let arr = [];
    
    // node1 and node 2 are grabbed along with root node and are passed as defaults in the lca finder function
    let lcaNode1 = node1;
    let lcaNode2 = node2;
    let lcaRoot = this.root;

    /* while (queue.length) {
      let currentNode = queue.shift();

      arr.push(currentNode);
      
      if (currentNode.left) queue.push(currentNode.left);
      if (currentNode.right) queue.push(currentNode.right);

      
    } */
     //renaming lcaNodes to be node1 and node2 
     function lca(node1, node2, root) {

      // either one of the two nodes or null is return if criteria is met
      if (!root || root === node1 || root === node2) return root;
     
     //splitting of sub trees happens here(left or right side of current root will become the new root at a lower level. this recursion continues until null or one of the requested nodes are found)
     let lcaLeft = lca(node1, node2, root.left);
     let lcaRight = lca(node1, node2, root.right);
     
     //root of a particular recursion level if both nodes are found.
     if (lcaLeft && lcaRight) return root;
      
     //in the event that both nodes aren't found, if one node is found at a particular recursion level, it is returned. null is returned otherwise.
     if(lcaLeft) return lcaLeft;
     return lcaRight;
     }

    
    
    return lca(lcaNode1, lcaNode2, lcaRoot);
  }

  pathSum2(target, root) {
    if (!root || root !== this.root) return [];
    let currSum = null; //cant use zero so must use null instead (works the same.)
    let path = [];
    let arr = [];   
    
    function seekTarget(root) {
      //base case, go back up if at a null
      if (!root) return;

      currSum += root.val;
      arr.push(root.val);

      //detects leaf nodes and pushes array of current path into the path array if target was reached after getting to leaf node.
      if (!root.left && !root.right && (currSum === target)) {
        path.push(new Array(...arr));
        // currSum -= root.val;
        // arr.pop();
      } else if(!root.left && !root.right) {
        // currSum-=root.val;
        // arr.pop();
      }

      //go to the next level if left and right sides are defined (null values will force an exit to go back up)
      if(root.left !== undefined) seekTarget(root.left);
      if(root.right !== undefined) seekTarget(root.right);
      
      //all left and right sides of a node were traversed, delete its value from the current sum and from the array, before going back up
      currSum -= root.val;
      arr.pop();
      return;



    }

    seekTarget(root);
    return path;




      //old version
      /* if((!currNode.left && currNode.right) && arr.reduce((sum, nextVal) => sum + nextVal) === target) {
        return true
      } 

        /* arr.push(currNode.val);
        if(currNode.left){
          currNode = currNode.left;
          equalTarget();
        }else{return}

        if(currNode.right) {
        currNode = currNode.right;
        equalTarget();
        }else{return} 

        // if(targetReached !== true); arr.pop();*/
      
    return path;
    
  }

  pathSum1(target, root) {
    if (!root || root !== this.root) return false;
    let currSum = 0;
    let targetReached = false

    function seekTarget (root) {
      //base case, recursion stops after a target was reached
      if (targetReached) return;
      
      //node's value added to to currSum
      currSum+=root.val;

      //if leaf node reached (both sides null), see if target was reached and indicate that it was if so, otherwise remove its value and go back up 
      if (!root.left && !root.right && (currSum === target)) {
        targetReached = true;
        return;
      } else if(!root.left && !root.right) {
        currSum-=root.val;
        return;
      }
      

      //enter either side if it has at least one child (doesn't enter a null, avoids infinite recursion);
      if (root.left) {let left = seekTarget(root.left);}
      if (root.right) {let right = seekTarget(root.right);}
      
      // at this point, neither side of a particular node has a descendant leaf node allowing a root-to-leaf path to get to target, remove it and go up a level (becomes inaccurate if target was reached but by then condition was already satisfied anyways.)
      currSum-=root.val;
      return;
      
    }

    seekTarget(root);

    return(targetReached);

  }

}

module.exports = { BinaryTree, BinaryTreeNode };
