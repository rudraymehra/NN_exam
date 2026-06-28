/* Coding questions — Deep Learning I: Neural Networks
   Reveal-style: read prompt, attempt on paper, then reveal the model solution.
   Fields: id, topic, exam, level, q, prompt(optional code/setup), solution(code), explain */
window.CODING = [

{
  id:"c1", topic:"Training loop", exam:false, level:"Core",
  q:"Write the standard PyTorch training loop for one epoch. Name all five steps in order.",
  prompt:"# model, criterion, optimizer, X_train, y_train already defined\nfor epoch in range(num_epochs):\n    # ??? fill in the 5 steps",
  solution:"for epoch in range(num_epochs):\n    model.train()\n    optimizer.zero_grad()          # 1. clear accumulated gradients\n    y_pred = model(X_train)        # 2. forward pass\n    loss   = criterion(y_pred, y_train)  # 3. compute loss\n    loss.backward()                # 4. backpropagate gradients\n    optimizer.step()               # 5. update weights",
  explain:"This exact loop is <b>identical for every architecture</b> — only the model and loss change. If you forget <span class='m'>zero_grad()</span>, gradients accumulate across iterations and training becomes unstable."
},
{
  id:"c2", topic:"Activations", exam:false, level:"Core",
  q:"Implement a single neuron with ReLU activation (NumPy, no frameworks). Then compute its output for x = [2.0, −1.0, 0.5], w = [0.5, −0.3, 0.8], b = 0.1.",
  prompt:"import numpy as np\n# implement neuron(x, w, b) with a ReLU activation",
  solution:"import numpy as np\ndef neuron(x, w, b):\n    z = np.dot(w, x) + b\n    return max(0.0, z)          # ReLU\n\n# z = 0.5*2 + (-0.3)*(-1) + 0.8*0.5 + 0.1\n#   = 1.0 + 0.3 + 0.4 + 0.1 = 1.8\n# ReLU(1.8) = 1.8",
  explain:"A neuron is just <b>weighted sum + bias → activation</b>. Here z = 1.8 (positive), so ReLU passes it through unchanged → <b>1.8</b>. A negative z would map to 0."
},
{
  id:"c3", topic:"CNNs", exam:false, level:"Core",
  q:"A 32×32×3 image passes through Conv2d(3, 16, kernel=5, stride=1, padding=2) then MaxPool2d(2). What is the output shape? Write a helper that computes conv output size.",
  prompt:"# input: 32 x 32 x 3\n# Conv2d(in=3, out=16, k=5, stride=1, pad=2)  ->  MaxPool2d(2)\n# output shape = ?",
  solution:"def conv_out(W, F, P, S):\n    return (W - F + 2*P) // S + 1\n\n# conv: (32 - 5 + 2*2)//1 + 1 = 32   -> 32 x 32 x 16\n# pool /2:                            -> 16 x 16 x 16\n# FINAL: 16 x 16 x 16",
  explain:"Output formula: <span class='m'>⌊(W − F + 2P)/S⌋ + 1</span>. Padding 2 with a 5×5 filter keeps spatial size (‘same’ conv); channels become 16 (one per filter); MaxPool(2) halves H and W → <b>16×16×16</b>."
},
{
  id:"c4", topic:"Debugging", exam:false, level:"Tricky",
  q:"Spot the bug. This classifier won't train well — why? Fix it.",
  prompt:"model = nn.Sequential(\n    nn.Linear(784, 256),\n    nn.BatchNorm1d(256),\n    nn.ReLU(),\n    nn.Linear(256, 10),\n    nn.ReLU(),                # <-- ?\n)\ncriterion = nn.CrossEntropyLoss()",
  solution:"model = nn.Sequential(\n    nn.Linear(784, 256),\n    nn.BatchNorm1d(256),\n    nn.ReLU(),\n    nn.Linear(256, 10),       # raw logits — NO activation here\n)\ncriterion = nn.CrossEntropyLoss()  # applies log-softmax internally",
  explain:"<b>Bug: a ReLU on the output layer.</b> <span class='m'>CrossEntropyLoss</span> expects raw logits (it applies log-softmax itself). A final ReLU clamps every logit ≥ 0, destroying negative scores and the class ranking. Remove it. (Also: never apply softmax manually before CrossEntropyLoss, and remember <span class='m'>model.eval()</span> at test time for BatchNorm.)"
},
{
  id:"c5", topic:"Loss & Optimization", exam:true, level:"Core",
  q:"Compute the cross-entropy loss in code for true class 2 (one-hot [0,1,0]) and predicted probabilities [0.2, 0.7, 0.1].",
  prompt:"import numpy as np\ny = np.array([0, 1, 0])\np = np.array([0.2, 0.7, 0.1])\n# loss = ?",
  solution:"import numpy as np\ny = np.array([0, 1, 0])\np = np.array([0.2, 0.7, 0.1])\nloss = -np.sum(y * np.log(p))\n# only the true class survives:\n# loss = -log(0.7) ≈ 0.357",
  explain:"Cross-entropy = −Σ yᵢ·log(pᵢ). With one-hot labels every term is 0 except the true class, so it reduces to <span class='m'>−log(p_true) = −log(0.7) ≈ 0.357</span>."
},
{
  id:"c6", topic:"Transformers", exam:false, level:"Tricky",
  q:"Implement scaled dot-product attention: Attention(Q,K,V) = softmax(QKᵀ/√d_k)·V.",
  prompt:"import torch\nimport torch.nn.functional as F\n# Q, K, V: (batch, seq_len, d_k)\n# return attention output and the weight matrix",
  solution:"import torch\nimport torch.nn.functional as F\n\ndef attention(Q, K, V):\n    d_k = Q.size(-1)\n    scores  = Q @ K.transpose(-2, -1) / d_k ** 0.5\n    weights = F.softmax(scores, dim=-1)   # over keys\n    return weights @ V, weights",
  explain:"Divide by <span class='m'>√d_k</span> so large dimensions don't push softmax into saturation (vanishing gradients). Softmax is over the <b>key</b> dimension, so each query's weights sum to 1. For the decoder you'd add a causal mask (−∞ on future positions) before softmax."
},
{
  id:"c7", topic:"Debugging", exam:false, level:"Tricky",
  q:"Predict the behavior: what happens during training if you forget to call optimizer.zero_grad() inside the loop?",
  prompt:"for X, y in loader:\n    y_pred = model(X)\n    loss = criterion(y_pred, y)\n    loss.backward()\n    optimizer.step()     # zero_grad() missing!",
  solution:"# PyTorch ACCUMULATES gradients in .grad by default.\n# Without zero_grad(), each backward() ADDS to the previous\n# gradients instead of replacing them.\n# Result: gradients grow batch over batch -> huge, wrong\n# update steps -> loss oscillates / diverges (often NaN).\n\n# Fix: call optimizer.zero_grad() before loss.backward().",
  explain:"Gradients accumulate by design (useful for RNNs / grad accumulation). In a normal loop you must clear them every step with <span class='m'>optimizer.zero_grad()</span>, or each update uses the sum of all past batches' gradients."
}

];
