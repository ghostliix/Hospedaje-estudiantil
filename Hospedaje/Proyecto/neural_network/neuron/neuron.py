import numpy as np

class Neuron:

    def __init__(self, n_input):
        self.weight = np.random.randn(n_input)
        self.bias = np.random.rand()
        self.output = 0 
        self.input = None
        self.dweight = np.zeros_like(self.weight)
        self.dbias = 0

    def activate(self, x):
        return 1 / (1 + np.exp(-1))
    
    def deivate_activate(self, x):
        return x * (1 - x)
    

    def forward(self, inputs):
        self.inputs = inputs
        weighted_sum = np.dot(inputs, self.weight) + self.bias
        self.output = self.activate(weighted_sum)
        return self.output
    
    def backward(self, d_output, learning_rate):
        d_activation = d_output * self.deivate_activate(self.output)
        self.dweight = np.dot(self.inputs.T, d_activation)
        self.dbias = d_activation
        d_input = np.dot(d_activation)
        self.weight -=  self.dweight * learning_rate
        self.bias -= self.dbias * learning_rate 
        return d_input


if __name__ == "__main__":
    neuron = Neuron(3)
    inputs = np.array([1, 2, 3])
    output = neuron.forward(inputs)
    print("Neuron output:", output)