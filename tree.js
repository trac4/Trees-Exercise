/** TreeNode: node for a general tree. */

class TreeNode {
  constructor(val, children = []) {
    this.val = val;
    this.children = children;
  }

  addChildren(...kids) {
      for (let kid of kids) {
          this.children.push(new TreeNode(kid));
      }
  }
}

class Tree {
  constructor(root = null) {
    this.root = root;
  }

  /** sumValues(): add up all of the values in the tree. */

  sumValues() {
    //node is put into an stack (represented by array)
    let stack = [this.root];
    let count = 0;

    while (stack.length) {
      //node is removed from array and is placed here (retains propeties)
      let current = stack.pop();
      count += current.val;  

      for (let child of current.children)
        //child nodes of current node is pushed to stack after it is no longer used
        stack.push(child);
    }
    return count;
  }

    /** countEvens(): count all of the nodes in the tree with even values. */
   countEvens() {
    //node is put into an stack (represented by array)
    let stack = [this.root];
    let count = 0;

    while (stack.length) {
      //node is removed from array and is placed here (retains propeties)
      let current = stack.pop();
      current.val % 2 === 0? count += 1 : count +=0  

      for (let child of current.children)
        //should node that isnt what we are looking for have any child nodes, those get placed into stack. while loop iterates beginning with newest child added to stack
        stack.push(child);
    }
    return count;
  }

    /** numGreater(lowerBound): return a count of the number of nodes
   * whose value is greater than lowerBound. */
    numGreater(x) {
    //node is put into an stack (represented by array)
    let stack = [this.root];
    let count = 0;

    while (stack.length) {
      //node is removed from array and is placed here (retains propeties)
      let current = stack.pop();
      current.val > x? count += 1 : count +=0  

      for (let child of current.children)
        //should node that isnt what we are looking for have any child nodes, those get placed into stack. while loop iterates beginning with newest child added to stack
        stack.push(child);
    }
    return count;
  }
}

module.exports = { Tree, TreeNode };
